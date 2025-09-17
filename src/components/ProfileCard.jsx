function ProfileCard({ name, role, profilePic }) {
    return(
        <div className="profile-card">
            <img src={profilePic} alt={name} width="100" />
            <h3>{name}</h3>
            <p>{role}</p>
        </div>
    )
}

export default ProfileCard;