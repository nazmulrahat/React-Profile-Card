import React from "react";

const Profile = () => {
  return (
    <div className="flex shadow-2xl flex-col items-center p-4 rounded-2xl border border-gray-500  w-fit mx-auto my-20">
      <img
        className="w-34 rounded-full border-blue-500  border-3 "
        src="/src/assets/profile.png"
        alt=""
      />
      <h1 className="text-xl font">Nazmul Haque Rahat</h1>
      <p className="text-gray-500">Frontend Developer</p>
      <a
        href="https://github.com/nazmulrahat"
        target="_blank"
        className="bg-blue-500 hover:bg-blue-700 px-3 py-1 my-2 rounded-lg text-white font-mono cursor-pointer"
      >
        View Profile
      </a>
    </div>
  );
};

export default Profile;
