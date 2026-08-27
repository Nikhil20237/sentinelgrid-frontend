import { Search, UserCheck, UserX } from "lucide-react";
import { useEffect, useState } from "react";
import "./Personnel.css";

function Personnel() {

  const [personnel, setPersonnel] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get personnel from Spring Boot
  useEffect(() => {

    fetch("http://localhost:8080/api/personnel")

      .then((response) => {

        if (!response.ok) {
          throw new Error("Failed to fetch personnel");
        }

        return response.json();
      })

      .then((data) => {

        console.log("SENTINELGRID PERSONNEL DATA:", data);

        setPersonnel(data);
        setLoading(false);

      })

      .catch((error) => {

        console.error(error);
        setError("Unable to connect to SentinelGrid Core");
        setLoading(false);

      });

  }, []);


  // Convert backend status to UI status
  const getDisplayStatus = (status) => {

    switch (status) {

      case "ON_DUTY":
        return "Active";

      case "OFF_DUTY":
        return "Offline";

      case "ON_LEAVE":
        return "Away";

      default:
        return "Unknown";
    }

  };


  // Filter personnel
  const filteredPersonnel = personnel.filter((person) => {

    const matchesSearch =
      person.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      person.id
        .toString()
        .includes(search);

    const matchesDepartment =
      department === "All" ||
      person.department === department;

    const displayStatus = getDisplayStatus(person.status);

    const matchesStatus =
      status === "All" ||
      displayStatus === status;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );

  });


  return (

    <div className="personnel-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>Personnel Monitoring</h1>

          <p>
            Monitor personnel activity, status and last known presence.
          </p>

        </div>


        <div className="personnel-count">

          <UserCheck size={18} />

          <span>
            {filteredPersonnel.length} Personnel
          </span>

        </div>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* FILTER BAR */}

      <div className="filter-bar">

        <div className="search-box">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search by ID or name..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        <select
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value)
          }
        >

          <option value="All">
            All Departments
          </option>

          <option value="Facility Ops">
            Facility Ops
          </option>

          <option value="Operations">
            Operations
          </option>

          <option value="Security">
            Security
          </option>

          <option value="IT">
            IT
          </option>

          <option value="Finance">
            Finance
          </option>

        </select>


        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >

          <option value="All">
            All Status
          </option>

          <option value="Active">
            Active
          </option>

          <option value="Away">
            Away
          </option>

          <option value="Offline">
            Offline
          </option>

          <option value="Unknown">
            Unknown
          </option>

        </select>

      </div>


      {/* TABLE */}

      <div className="personnel-table-container">

        {loading ? (

          <div className="loading">
            Loading personnel...
          </div>

        ) : (

          <table className="personnel-table">

            <thead>

              <tr>

                <th>ID</th>

                <th>PERSONNEL</th>

                <th>DEPARTMENT</th>

                <th>STATUS</th>

                <th>CURRENT ZONE</th>

                <th>LAST CHECK-IN</th>

              </tr>

            </thead>


            <tbody>

              {filteredPersonnel.length > 0 ? (

                filteredPersonnel.map((person) => {

                  const displayStatus =
                    getDisplayStatus(person.status);

                  return (

                    <tr key={person.id}>

                      {/* ID */}

                      <td>

                        <span className="person-id">

                          P-
                          {String(person.id).padStart(3, "0")}

                        </span>

                      </td>


                      {/* NAME */}

                      <td>

                        <div className="person-name">

                          <div className="avatar">

                            {person.fullName.charAt(0)}

                          </div>

                          <span>
                            {person.fullName}
                          </span>

                        </div>

                      </td>


                      {/* DEPARTMENT */}

                      <td>

                        <span className="department">

                          {person.department}

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`status ${displayStatus.toLowerCase()}`}
                        >

                          <span className="status-dot">
                            ●
                          </span>

                          {displayStatus}

                        </span>

                      </td>


                      {/* ZONE */}

                      <td>

                        <span className="zone">

                          {person.currentZone || "Unknown"}

                        </span>

                      </td>


                      {/* LAST CHECK-IN */}

                      <td>

                        <span className="last-seen">

                          {person.lastCheckIn
                            ? new Date(
                                person.lastCheckIn
                              ).toLocaleString()
                            : "Not available"}

                        </span>

                      </td>

                    </tr>

                  );

                })

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="no-results"
                  >

                    <UserX size={24} />

                    <p>
                      No personnel found.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        )}

      </div>

    </div>

  );

}

export default Personnel;