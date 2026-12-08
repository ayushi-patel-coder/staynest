
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function OwnerDashboard() {
  const [stats, setStats] = useState({
    totalPGs: 0,
    verifiedPGs: 0,
    pendingPGs: 0
  });

  const [pgs, setPgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  // FETCH DASHBOARD DATA
  const fetchDashboard = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      }

      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Please log in as an owner to access your dashboard."
        );
      }

      const headers = {
        Authorization: `Bearer ${token}`
      };

      const [statsResponse, listingsResponse] = await Promise.all([
        fetch("http://localhost:5000/api/pgs/my-stats", { headers }),
        fetch("http://localhost:5000/api/pgs/my-listings", { headers })
      ]);

      const statsData = await statsResponse.json();
      const listingsData = await listingsResponse.json();

      if (!statsResponse.ok || !listingsResponse.ok) {
        throw new Error(
          statsData.message ||
          listingsData.message ||
          "Unable to load dashboard."
        );
      }

      setStats(statsData.stats);
      setPgs(listingsData.pgs);

    } catch (err) {
      setError(err.message);
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  }, []);

  // LOAD DASHBOARD WHEN PAGE OPENS
  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // DELETE PG LISTING
  const handleDelete = async (pg) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${pg.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(pg._id);
      setActionError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Please log in again to delete this listing."
        );
      }

      const response = await fetch(
        `http://localhost:5000/api/pgs/${pg._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete PG listing."
        );
      }

      // Refresh listings and statistics
      await fetchDashboard(false);

    } catch (err) {
      setActionError(err.message);
    } finally {
      setDeletingId("");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{
        padding: "40px 6%",
        minHeight: "80vh"
      }}>

        {loading ? (
          <h2 style={{ padding: "40px 0", color: "#142B4A" }}>
            Loading dashboard...
          </h2>
        ) : error ? (
          <p style={{ padding: "40px 0", color: "red" }}>
            {error}
          </p>
        ) : (
          <>
            <h1 style={{ color: "#142B4A" }}>
              Owner Dashboard
            </h1>

            <p>Manage your PG listings with StayNest.</p>

            {/* DASHBOARD STATISTICS */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "20px",
              margin: "30px 0"
            }}>
              {[
                ["Total PGs", stats.totalPGs],
                ["Verified PGs", stats.verifiedPGs],
                ["Pending PGs", stats.pendingPGs]
              ].map(([label, value]) => (
                <div key={label} style={{
                  padding: "24px",
                  border: "1px solid #E5EAF0",
                  borderRadius: "14px"
                }}>
                  <h3>{label}</h3>
                  <h2 style={{ color: "#142B4A" }}>
                    {value}
                  </h2>
                </div>
              ))}
            </div>

            {/* PG LISTINGS */}
            <div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  flexWrap: "wrap",
  marginBottom: "20px"
}}>
  <h2 style={{ color: "#142B4A" }}>
    My PG Listings
  </h2>

  <Link
    to="/owner/add-listing"
    style={{
      background: "#142B4A",
      color: "#FFFFFF",
      padding: "11px 18px",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "600"
    }}
  >
    + Add New PG
  </Link>
</div>

            {actionError && (
              <p style={{
                color: "#B42318",
                marginBottom: "15px"
              }}>
                {actionError}
              </p>
            )}

            {pgs.length === 0 ? (
              <p>You haven't added any PG listings yet.</p>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px"
              }}>
                {pgs.map((pg) => (
                  <div key={pg._id} style={{
                    border: "1px solid #E5EAF0",
                    borderRadius: "14px",
                    padding: "20px"
                  }}>

                    <h3>{pg.name}</h3>

                    <p>{pg.city}</p>

                    <p>₹{pg.rent}/month</p>

                    <p>
                      {pg.isVerified
                        ? "Verified"
                        : "Pending verification"}
                    </p>

                    <p>
                      {pg.availability
                        ? "Available"
                        : "Currently unavailable"}
                    </p>

                    {/* EDIT AND DELETE BUTTONS */}
                    <div style={{
                      display: "flex",
                      gap: "12px",
                      marginTop: "15px",
                      alignItems: "center",
                      flexWrap: "wrap"
                    }}>

                      <Link
                        to={`/owner/edit-listing/${pg._id}`}
                        style={{
                          color: "#142B4A",
                          fontWeight: "bold"
                        }}
                      >
                        Edit Listing
                      </Link>

                      <button
                        onClick={() => handleDelete(pg)}
                        disabled={deletingId === pg._id}
                        style={{
                          background: "#B42318",
                          color: "#FFFFFF",
                          border: "none",
                          padding: "9px 14px",
                          borderRadius: "7px",
                          cursor: deletingId === pg._id
                            ? "not-allowed"
                            : "pointer",
                          opacity: deletingId === pg._id ? 0.7 : 1
                        }}
                      >
                        {deletingId === pg._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </>
  );
}

export default OwnerDashboard;
