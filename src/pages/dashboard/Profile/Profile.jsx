import React, { use, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../../../Context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user } = use(AuthContext);

    const [profile, setProfile] = useState({});
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    // =========================
    // GET PROFILE DATA
    // =========================
    useEffect(() => {
        if (user?.email) {
            axios
                .get(`https://freelance-marketplace-server-zeta.vercel.app/users/profile?email=${user.email}`)
                .then(res => {
                    setProfile(res.data);
                    setFormData(res.data);
                })
                .catch(err => console.error(err));
        }
    }, [user]);

    // =========================
    // UPDATE PROFILE
    // =========================
    const handleUpdate = async (e) => {
        e.preventDefault();

        const res = await axios.patch(
            `https://freelance-marketplace-server-zeta.vercel.app/users/profile?email=${user.email}`,
            formData
        );

        if (res.data.modifiedCount > 0) {
            setProfile(formData);
            setIsEditing(false);
            toast("Profile Updated Successfully");
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>

            {/*PROFILE IMAGE*/}
            <div className="flex flex-col items-center mb-6">
                <img
                    src={
                        profile?.photo ||
                        user?.photoURL || 
                        "https://i.ibb.co/2kRkJrH/user.png"
                    }
                    alt="Profile"
                    className="w-32 h-32 rounded-full border object-cover"
                />
                <p className="mt-2 font-semibold">
                    {profile?.name || user?.displayName || "No Name"}
                </p>
            </div>

            {/* VIEW MODE */}
            {!isEditing ? (
                <div className="space-y-2">
                    <p><b>Name:</b> {profile?.name || 'Not set'}</p>
                    <p><b>Email:</b> {user?.email}</p>
                    <p><b>Phone:</b> {profile?.phone || 'Not set'}</p>
                    <p><b>Address:</b> {profile?.address || 'Not set'}</p>

                    <button
                        onClick={() => setIsEditing(true)}
                        className="btn btn-primary mt-4"
                    >
                        Edit Profile
                    </button>
                </div>
            ) : (
                /*EDIT MODE  */
                <form onSubmit={handleUpdate} className="space-y-3">
                    <input
                        className="input input-bordered w-full"
                        placeholder="Name"
                        value={formData.name || ''}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                    />

                    <input
                        className="input input-bordered w-full"
                        placeholder="Phone"
                        value={formData.phone || ''}
                        onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                        }
                    />

                    <textarea
                        className="textarea textarea-bordered w-full"
                        placeholder="Address"
                        value={formData.address || ''}
                        onChange={(e) =>
                            setFormData({ ...formData, address: e.target.value })
                        }
                    />

                    {/* PROFILE IMAGE URL */}
                    <input
                        className="input input-bordered w-full"
                        placeholder="Profile Image URL"
                        value={formData.photo || ''}
                        onChange={(e) =>
                            setFormData({ ...formData, photo: e.target.value })
                        }
                    />

                    <div className="flex gap-3 pt-2">
                        <button type="submit" className="btn btn-success">
                            Save
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="btn btn-outline"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default Profile;
