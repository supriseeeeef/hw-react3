import PropTypes from 'prop-types';
import styles from './Statistics.module.css';


export default function Statistics({ title, stats }) {
    return (
        <section className={styles.statistics}>
            {title && <h2>{title}</h2>}
            <ul className={styles.list}>
                {stats.map(item => (
                    <li key={item.id}>
                        {item.label}: {item.percentage}%
                    </li>
                ))}
            </ul>
        </section>
    );
}


Statistics.propTypes = {
    title: PropTypes.string,
    stats: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            percentage: PropTypes.number.isRequired,
        })
    ).isRequired,
};