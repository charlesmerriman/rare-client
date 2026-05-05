import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getProfile, updateProfile } from "../../managers/UserManager"

export const UserProfileEdit = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const firstNameRef = useRef(null)
  const lastNameRef = useRef(null)
  const bioRef = useRef(null)

  useEffect(() => {
    getProfile(userId).then(setProfile)
  }, [userId])

  const handleSubmit = (e) => {
    e.preventDefault()
    updateProfile(userId, {
      first_name: firstNameRef.current.value,
      last_name: lastNameRef.current.value,
      bio: bioRef.current.value,
    }).then(() => navigate(`/profiles/${userId}`))
  }

  if (!profile) return null

  return (
    <section className="section">
      <div className="box" style={{ maxWidth: 520 }}>
        <h1 className="title is-4">Edit Profile</h1>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label className="label">First Name</label>
            <div className="control">
              <input
                className="input"
                type="text"
                ref={firstNameRef}
                defaultValue={profile.first_name ?? ""}
              />
            </div>
          </div>
          <div className="field">
            <label className="label">Last Name</label>
            <div className="control">
              <input
                className="input"
                type="text"
                ref={lastNameRef}
                defaultValue={profile.last_name ?? ""}
              />
            </div>
          </div>
          <div className="field">
            <label className="label">Bio</label>
            <div className="control">
              <textarea
                className="textarea"
                ref={bioRef}
                defaultValue={profile.bio ?? ""}
                rows={4}
              />
            </div>
          </div>
          <div className="buttons mt-4">
            <button className="button is-primary" type="submit">Save</button>
            <button
              className="button"
              type="button"
              onClick={() => navigate(`/profiles/${userId}`)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
