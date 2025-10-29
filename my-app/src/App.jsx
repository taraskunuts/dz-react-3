import React from 'react';
import user from '../../src/data/user.json';
import data from '../../src/data/data.json';
import friends from '../../src/data/friends.json';
import transactions from '../../src/data/transactions.json';
import { Profile, Statistics, FriendList, TransactionHistory } from './components/SocialComponents';

function App() {
  return (
    <div className="p-8 space-y-8 bg-gray-100 min-h-screen">
      <Profile {...user} stats={user.stats} />
      <Statistics title="Upload stats" stats={data} />
      <FriendList friends={friends} />
      <TransactionHistory items={transactions} />
    </div>
  );
}

export default App;
