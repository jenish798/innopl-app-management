import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useUpdateUserMutation,useGetCurrentUserQuery } from './profileSlice';
import './Profile.css';

const Profile = () => {
  // const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const { data: currentUser, isLoading } = useGetCurrentUserQuery();
  const [updateUser] = useUpdateUserMutation();
  const [formData, setFormData] = useState({ name: currentUser?.name || '', email: currentUser?.email || '' });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateUser(formData);
    setEditing(false);
  };

  useEffect(()=>{
    setFormData({ name: currentUser?.name || '', email: currentUser?.email || '' });
  },[currentUser])

  console.log("currentUser", currentUser);

  if(isLoading){
    return <div>Loading...</div>;
  }

  return (
    <motion.div
      className="profile-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="profile-card"
        initial={{ y: 30, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 12 }}
      >
        <div className="profile-header">
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            My Profile
          </motion.h2>

          {!editing && (
            <motion.button
              className="edit-btn"
              onClick={() => setEditing(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
            >
              Edit
            </motion.button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!editing ? (
            <motion.div
              key="view-mode"
              className="profile-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="profile-row"
                whileHover={{ scale: 1.02 }}
              >
                <span className="label">Name:</span>
                <span className="value">{currentUser?.name}</span>
              </motion.div>

              <motion.div
                className="profile-row"
                whileHover={{ scale: 1.02 }}
              >
                <span className="label">Email:</span>
                <span className="value">{currentUser?.email}</span>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="edit-mode"
              className="profile-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            >
              <motion.div
                className="form-group"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                className="form-group"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                className="form-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <motion.button
                  className="save-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                >
                  Save
                </motion.button>

                <motion.button
                  className="cancel-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Profile;
