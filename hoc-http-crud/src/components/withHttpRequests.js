import React, { useState, useEffect } from "react";
import axios from "axios";

const withHttpRequests = (WrappedComponent, apiUrl) => {
  return function WithHttpRequests() {
    const [data, setData] = useState([]);

    useEffect(() => {
      axios
        .get(apiUrl)
        .then((res) => setData(res.data))
        .catch((err) => console.error(err));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const addUser = (user) => setData([...data, user]);
    const updateUser = (id, updatedUser) =>
      setData(data.map((u) => (u.id === id ? updatedUser : u)));
    const deleteUser = (id) => setData(data.filter((u) => u.id !== id));

    return (
      <WrappedComponent
        data={data}
        addUser={addUser}
        updateUser={updateUser}
        deleteUser={deleteUser}
      />
    );
  };
};

export default withHttpRequests;