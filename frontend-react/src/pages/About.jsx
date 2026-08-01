import { useEffect, useState } from "react";
import { getProfiles } from "../services/api";

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfiles()
      .then((res) => {
        console.log("API response:", res);
        console.log("res.data:", res?.data);

        const payload = res?.data;
        const parsedBody = typeof payload?.body === "string" ? JSON.parse(payload.body) : payload?.body || payload;
        const parsed = Array.isArray(parsedBody) ? parsedBody[0] : parsedBody;
        console.log("Parsed profile data:", parsed);
        setProfile(parsed);
      })
      .catch((err) => {
        console.error("Failed to load profile:", err);
      });
  }, []);

  //console.log("Profile state:", profile?.user_id, profile?.education);
  const profileItems = profile && typeof profile === "object" ? [profile] : [];

  return (
    <div className="scb-main scb-page-section">

      <h1 className="text-3xl font-bold mb-6 text-white">About Me</h1>

      {/* Profile Section */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-2">Profile</h2>
        <p>
          { profile?.profile_summary }
        </p>
      </div>
      {/* {profileItems.length === 0 ? (
        <p>Loading profiles...</p>
      ) : (
        <div className="scb-card-list">
          {profileItems.map((p, i) => (
            <div key={i} className="scb-card">
              <h3 className="text-lg font-bold">{p?.user_id || "Profile"}</h3>
              <p>{p?.education || "No education details available."}</p>
            </div>
          ))}
        </div>
      )} */}

      {/* Education */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-2">Education</h2>
        <ul className="list-disc ml-5">
          <li>{ profile?.education }</li>
        </ul>
      </div>

      {/* Career Objective */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-2">Career Objective</h2>
        <p>
          { profile?.career_obj }
        </p>
      </div>

      {/* Technical Interests */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Technical Interests</h2>
        <ul className="list-disc ml-5">
          { profile?.technical_interests? profile.technical_interests.split('\n').map((interest, index) => (
            <li key={index}>{interest.trim()}</li>
          )) : <li>No technical interests available.</li>}
        </ul>
      </div>
        

    </div>
  );
}