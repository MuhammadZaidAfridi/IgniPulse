// import React from "react";

// const cards = [
//   {
//     id: 1,
//     gradient: "from-yellow-400 to-orange-500",
//     shareColor: "bg-yellow-500 hover:bg-yellow-600",
//     iconBorder: "border-yellow-500",
//   },
//   {
//     id: 2,
//     gradient: "from-blue-400 to-blue-600",
//     shareColor: "bg-blue-500 hover:bg-blue-600",
//     iconBorder: "border-blue-500",
//   },
//   {
//     id: 3,
//     gradient: "from-rose-500 to-purple-700",
//     shareColor: "bg-rose-500 hover:bg-rose-100",
//     iconBorder: "border-rose-500",
//   },
// ];

// const  Cards = () => {
//   return (
//     // <div className="min-h-screen flex items-center justify-center gap-6 bg-gray-100 p-6 flex-wrap">
//     //   {cards.map((card) => (
//     //     <div
//     //       key={card.id}
//     //       className="w-72 rounded-xl  bg-white shadow-md"
//     //     >
//     //       {/* Top Gradient Section */}
//     //       <div className={`h-32 bg-gradient-to-r ${card.gradient} flex items-end justify-center`}>
//     //         {/* Icon Circle */}
//     //         <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center border-4 ${card.iconBorder}`}>
//     //           👏
//     //         </div>
//     //       </div>

//     //       {/* Text Content */}
//     //       <div className="p-5 text-center">
//     //         <h2 className="text-xl font-semibold mb-2">Congratulations!</h2>
//     //         <p className="text-gray-600 text-sm mb-4">
//     //           Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
//     //           blandit convallis.
//     //         </p>

//     //         {/* Buttons */}
//     //         <div className="flex justify-center gap-3">
//     //           <button className={`text-white text-sm px-4 py-2 rounded-md ${card.shareColor}`}>
//     //             Share
//     //           </button>
//     //           <button className="text-gray-600 border border-gray-300 text-sm px-4 py-2 rounded-md hover:bg-gray-100">
//     //             Skip
//     //           </button>
//     //         </div>
//     //       </div>
//     //     </div>
//     //   ))}
//     // </div>
//      <div className="max-w-sm mx-auto bg-white rounded-xl overflow-hidden shadow-lg text-center">
//       {/* Background image */}
//       <div className="h-24 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')` }}></div>

//       {/* Profile Image */}
//       <div className="flex justify-center -mt-12">
//         <img
//           className="w-24 h-24 object-cover rounded-full border-4 border-white"
//           src="https://randomuser.me/api/portraits/women/68.jpg" // Replace with your image
//           alt="Profile"
//         />
//       </div>

//       {/* Name & Title */}
//       <div className="mt-4">
//         <h2 className="text-xl font-semibold text-gray-800">Sarah Smith</h2>
//         <p className="text-gray-500 text-sm">Freelance Web Designer</p>
//       </div>

//       {/* Stats */}
//       <div className="flex justify-around mt-4 text-gray-700">
//         <div className="flex flex-col items-center">
//           <svg className="w-5 h-5 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.164 3.584a1 1 0 00.95.69h3.862c.969 0 1.371 1.24.588 1.81l-3.124 2.27a1 1 0 00-.364 1.118l1.164 3.584c.3.921-.755 1.688-1.54 1.118l-3.124-2.27a1 1 0 00-1.176 0l-3.124 2.27c-.784.57-1.838-.197-1.54-1.118l1.164-3.584a1 1 0 00-.364-1.118L2.397 9.01c-.783-.57-.38-1.81.588-1.81h3.862a1 1 0 00.95-.69l1.164-3.584z" /></svg>
//           <span className="text-sm font-medium">2k</span>
//         </div>
//         <div className="flex flex-col items-center">
//           <svg className="w-5 h-5 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M13 7a3 3 0 11-6 0 3 3 0 016 0zM4 14a4 4 0 014-4h4a4 4 0 014 4v1H4v-1z" /></svg>
//           <span className="text-sm font-medium">10k</span>
//         </div>
//         <div className="flex flex-col items-center">
//           <svg className="w-5 h-5 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 00-2 2v2a2 2 0 002 2v6a2 2 0 002 2h8a2 2 0 002-2v-6a2 2 0 002-2V5a2 2 0 00-2-2H4zm0 2h12v2H4V5z" /></svg>
//           <span className="text-sm font-medium">15</span>
//         </div>
//       </div>

//       {/* Follow Button */}
//       <div className="mt-6 mb-4">
//         <button className="px-6 py-2 bg-blue-900 text-white rounded-full font-semibold hover:bg-blue-800">
//           Follow
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cards;

import React from "react";

// User data in an array
const users = [
  {
    name: "Sarah Smith",
    role: "Freelance Web Designer",
    followers: 2,
    following: 10,
    projects: 15,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "John Doe",
    role: "UI/UX Designer",
    followers: 3,
    following: 8,
    projects: 12,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Ava Johnson",
    role: "Front-End Developer",
    followers: 4,
    following: 11,
    projects: 18,
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

function Cards() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-2xl font-bold text-center mb-8">Our Team</h1>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden w-full max-w-sm mx-auto"
          >
            {/* Background Image */}
            <div
              className="h-32 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://source.unsplash.com/random/400x200')",
              }}
            />

            {/* Profile Content */}
            <div className="flex flex-col items-center p-6">
              <img
                className="w-24 h-24 object-cover rounded-full border-4 border-white -mt-16"
                src={user.image}
                alt={user.name}
              />
              <h2 className="text-xl font-semibold mt-2">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.role}</p>

              {/* Stats */}
              <div className="flex justify-around w-full mt-4 text-center text-sm text-gray-600">
                <div>
                  <div className="font-semibold">{user.followers}k</div>
                  <div>Followers</div>
                </div>
                <div>
                  <div className="font-semibold">{user.following}k</div>
                  <div>Following</div>
                </div>
                <div>
                  <div className="font-semibold">{user.projects}</div>
                  <div>Projects</div>
                </div>
              </div>

              {/* Follow Button */}
              <button className="mt-6 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-full">
                Follow
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cards;
