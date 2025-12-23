import PropTypes from 'prop-types';
import styles from './Profile.module.css';


export default function Profile({ username, tag, location, avatar, stats }) {
    return (
        <div className={styles.profile}>
            <img src={avatar} alt={username} className={styles.avatar} />
            <p className={styles.name}>{username}</p>
            <p className={styles.tag}>@{tag}</p>
            <p className={styles.location}>{location}</p>
            <ul className={styles.stats}>
                <li>Followers: {stats.followers}</li>
                <li>Views: {stats.views}</li>
                <li>Likes: {stats.likes}</li>
            </ul>
        </div>
    );
}


Profile.propTypes = {
    username: PropTypes.string.isRequired,
    tag: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    stats: PropTypes.shape({
        followers: PropTypes.number.isRequired,
        views: PropTypes.number.isRequired,
        likes: PropTypes.number.isRequired,
    }).isRequired,
};