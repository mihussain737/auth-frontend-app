import React from "react";

const Dashboard = () => {
  const username = localStorage.getItem("username") || "User";

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-3xl w-full text-center">

        <div className="text-6xl mb-5">
          👋
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
          Welcome to My App!
        </h1>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Hello, {username}
        </h2>

        <p className="text-gray-500 leading-relaxed mb-6">
          You have successfully logged in. We're happy to
          have you here. Explore your dashboard, manage
          your activities and stay productive.
        </p>

        <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">
          ✓ Successfully authenticated
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">

          <div className="bg-blue-50 rounded-xl p-5">
            <div className="text-3xl mb-2">🔐</div>
            <h3 className="font-semibold text-gray-700">
              Secure Access
            </h3>
          </div>

          <div className="bg-blue-50 rounded-xl p-5">
            <div className="text-3xl mb-2">👤</div>
            <h3 className="font-semibold text-gray-700">
              Your Profile
            </h3>
          </div>

          <div className="bg-blue-50 rounded-xl p-5">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold text-gray-700">
              Track Activities
            </h3>
          </div>

        </div>

        <p className="text-gray-400 text-sm mt-8">
          Have a great day and keep growing! 🚀
        </p>

      </div>

    </div>
  );
};

export default Dashboard;