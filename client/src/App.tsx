import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Board from './pages/Board';
import Main from './pages/Main';
import Purchase from './pages/Purchase';
import MyPage from './pages/MyPage';
import EditProfile from './pages/EditProfile';
import Order from './pages/Order';
import Signup from './pages/Signup';
import './App.css'; // Import global styles

import MyOrderList from './pages/MyOrderList';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Main />} />
          <Route path="/board" element={<Board />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/order" element={<Order />} />
          <Route path="/my-orders" element={<MyOrderList />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
