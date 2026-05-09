import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchDashboardSummary,
  fetchProfile,
  updateProfile,
} from "../features/user/userSlice";

import { deleteNews, fetchMyNews } from "../features/news/newsSlice";

const imageBaseUrl = 'http://localhost:5000';

const Dashboard = () => {
  const dispatch = useDispatch();

  const { profile, dashboard, success } = useSelector((state) => state.user);
  const { myNews } = useSelector((state) => state.news);

  const [profileData, setProfileData] = useState({
    name: "",
    phone: "",
    bio: "",
    password: "",
    image: null,
  });

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchDashboardSummary());
    dispatch(fetchMyNews());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setProfileData({
        name: profile.name || "",
        phone: profile.phone || "",
        bio: profile.bio || "",
        password: "",
        image: null,
      });
    }
  }, [profile]);

  const handleProfileChange = (e) => {
    if (e.target.name === "image") {
      setProfileData((prev) => ({
        ...prev,
        image: e.target.files[0],
      }));
    } else {
      setProfileData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", profileData.name);
    formData.append("phone", profileData.phone);
    formData.append("bio", profileData.bio);

    if (profileData.password) {
      formData.append("password", profileData.password);
    }

    if (profileData.image) {
      formData.append("image", profileData.image);
    }

    dispatch(updateProfile(formData));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this news?");

    if (confirmDelete) {
      dispatch(deleteNews(id));
    }
  };

  const profileImage = profile?.image ? `${imageBaseUrl}${profile.image}`: "";

  return (
    <main className="container section">
      <div className="dashboard-header">
        <div>
          <h1>User Dashboard</h1>
          <p>Manage your profile and published news.</p>
        </div>

        <Link to="/dashboard/create-news" className="primary-btn">
          Create News
        </Link>
      </div>

      <div className="dashboard-stats">
        <div>
          <h3>{dashboard?.totalNews || 0}</h3>
          <p>Total News</p>
        </div>

        <div>
          <h3>{dashboard?.publishedNews || 0}</h3>
          <p>Published</p>
        </div>

        <div>
          <h3>{dashboard?.draftNews || 0}</h3>
          <p>Draft</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="profile-card">
          <h2>Profile Information</h2>

          <img src={profileImage} alt="Profile" className="profile-img" />

          {success && <p className="success-text">Profile updated successfully.</p>}

          <form onSubmit={handleProfileSubmit}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleProfileChange}
              required
            />

            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={profileData.phone}
              onChange={handleProfileChange}
            />

            <label>Bio</label>
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleProfileChange}
            ></textarea>

            <label>New Password</label>
            <input
              type="password"
              name="password"
              placeholder="Leave empty if unchanged"
              value={profileData.password}
              onChange={handleProfileChange}
            />

            <label>Profile Image</label>
            <input type="file" name="image" onChange={handleProfileChange} />

            <button type="submit">Update Profile</button>
          </form>
        </section>

        <section className="my-news-card">
          <h2>My News</h2>

          {myNews?.length === 0 ? (
            <p>You have not created any news yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Views</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {myNews?.map((item) => (
                    <tr key={item._id}>
                      <td>{item.title}</td>
                      <td>{item?.category?.name}</td>
                      <td>{item.status}</td>
                      <td>{item.views}</td>
                      <td>
                        <Link to={`/dashboard/edit-news/${item._id}`}>
                          Edit
                        </Link>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;