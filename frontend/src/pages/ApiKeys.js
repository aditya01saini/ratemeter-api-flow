import React, { useState, useEffect } from "react";
import axios from "axios";

const ApiKeys = () => {
  const [apiKeys, setApiKeys] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const fetchApiKeys = async () => {
    try {
      const res = await axios.get("/api/keys");
      setApiKeys(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createApiKey = async () => {
    try {
      await axios.post("/api/keys", { name });
      setName("");
      fetchApiKeys();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">API Keys</h1>
      <div className="mb-8">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="API Key Name"
          className="border p-3 rounded-lg w-full md:w-64 mr-4"
        />
        <button
          onClick={createApiKey}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium"
        >
          Create API Key
        </button>
      </div>
      <div className="grid gap-4">
        {apiKeys.map((key) => (
          <div key={key._id} className="bg-gray-50 p-6 rounded-xl">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{key.name}</p>
                <code className="bg-gray-200 px-3 py-1 rounded text-sm mt-1 block">
                  {key.key}
                </code>
              </div>
              <span className="text-sm text-gray-500">
                {key.usage?.length || 0} requests
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiKeys;
