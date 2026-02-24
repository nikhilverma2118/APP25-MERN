import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const View = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState([]);
  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("dataArr")) || [];
    setUserData(data);
  }, []);

  const handleDelete = (id) => {
    let newData = [...userData];
    newData.splice(id, 1);
    localStorage.setItem("dataArr", JSON.stringify(newData));
    setUserData(newData);
  };

  const handleEdit = (id, user) => {
    localStorage.setItem("editData", JSON.stringify(user));
    navigate(`/edit/${id}`);
  };

  return (
    <div className="container-fluid mt-5 px-4 px-md-5">
      <h2 className="text-center mb-4">Registered Users</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center">
          <thead className="table-dark">
            <tr>
              <th>Sr.no</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Age</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {userData.length === 0 ? (
              <tr>
                <td colSpan="7">No data found</td>
              </tr>
            ) : (
              userData.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.uname}</td>
                  <td>{item.email}</td>
                  <td>{item.age}</td>
                  <td>{item.mobile}</td>
                  <td>
                    <MdDelete
                      onClick={() => {
                        handleDelete(index);
                      }}
                      className="text-danger me-2 fs-4"
                    />
                    <FaEdit
                      onClick={() => {
                        handleEdit(index, item);
                      }}
                      className="text-secondary fs-5"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default View;
