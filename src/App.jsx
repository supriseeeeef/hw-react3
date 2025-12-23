import Profile from './components/Profile/Profile';
import Statistics from './components/Statistics/Statistics';
import FriendList from './components/FriendList/FriendList';
import TransactionHistory from './components/TransactionHistory/TransactionHistory';


import profileData from './data/user.json';
import statisticsData from './data/statistics.json';
import friendsData from './data/friends.json';
import transactionsData from './data/transactions.json';


export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <Profile {...profileData} />
      <Statistics title="Upload stats" stats={statisticsData} />
      <FriendList friends={friendsData} />
      <TransactionHistory items={transactionsData} />
    </div>
  );
}