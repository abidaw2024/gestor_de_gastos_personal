//1. IMPORTACIONES
//2. ESTADO Y REFERENCIAS
import '../styles/listas.css';

export const TransacionList = ({ transactions }) => {
    return (
        <div>
            <ul>
                {
                    transactions.map((transaction) => (
                        <li key={transaction._id}>
                            <strong>{transaction.category}</strong> —
                            {transaction.type === 'income' ? ' Ingreso' : ' Gasto'}
                            <br />
                            💰 {transaction.amount} | 🗓️ {new Date(transaction.date).toLocaleDateString()}
                            <br />
                            {transaction.description && <em>{transaction.description}</em>}
                        </li>
                    ))
                }
            </ul>
        </div>
    );
};

export default TransacionList
