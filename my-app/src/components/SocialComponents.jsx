import React from 'react';
import PropTypes from 'prop-types';

export function Profile({ username, tag, location, avatar, stats }) {
  return (
    <div className="profile bg-white rounded-2xl shadow-md max-w-sm overflow-hidden">
      <div className="description p-6 text-center">
        <img src={avatar} alt="User avatar" className="avatar w-28 h-28 rounded-full mx-auto mb-4 object-cover" />
        <p className="name font-semibold text-lg">{username}</p>
        <p className="tag text-gray-500">@{tag}</p>
        <p className="location text-gray-500">{location}</p>
      </div>
      <ul className="stats flex bg-gray-50 divide-x text-center">
        <li className="flex-1 p-4"><span>Followers</span><span>{stats.followers}</span></li>
        <li className="flex-1 p-4"><span>Views</span><span>{stats.views}</span></li>
        <li className="flex-1 p-4"><span>Likes</span><span>{stats.likes}</span></li>
      </ul>
    </div>
  );
}

// Other components omitted for brevity (Statistics, FriendList, TransactionHistory)
