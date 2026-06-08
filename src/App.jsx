import React from 'react';
import './App.css';

const luana = {
	cliente: 'Luana',
	idade: 27,
	compras: [
		{ nome: 'Notebook', preco: 'R$ 2500' },
		{ nome: 'Geladeira', preco: 'R$ 3000' },
		{ nome: 'Smartphone', preco: 'R$ 1500' },
	],
	ativa: true,
};
const mario = {
	cliente: 'Mario',
	idade: 31,
	compras: [
		{ nome: 'Notebook', preco: 'R$ 2500' },
		{ nome: 'Geladeira', preco: 'R$ 3000' },
		{ nome: 'Smartphone', preco: 'R$ 1500' },
		{ nome: 'Guitarra', preco: 'R$ 3500' },
	],
	ativa: false,
};
const calcularTotal = (compras) => {
	return compras.reduce((acc, item) => {
		const valor = Number(item.preco.replace('R$ ', '').replace('.', ''));
		return acc + valor;
	}, 0);
};
const ClienteCard = ({ dados }) => {
	const total = calcularTotal(dados.compras);
	const gastoAlto = total > 10000;
	return (
		<div
			style={{
				border: '1px solid #ddd',
				borderRadius: '12px',
				padding: '24px',
				maxWidth: '420px',
				fontFamily: 'sans-serif',
				backgroundColor: '#fff',
				boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
			}}>
			{/* Cabeçalho */}
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					marginBottom: '20px',
				}}>
				<div>
					<h2 style={{ margin: 0, fontSize: '20px' }}>{dados.cliente}</h2>
					<p
						style={{
							margin: '4px 0 0',
							color: '#666',
							fontSize: '14px',
						}}>
						{dados.idade} anos
					</p>
				</div>
				{/* Badge de situação */}
				<span
					style={{
						backgroundColor: dados.ativa ? '#d4edda' : '#f8d7da',
						color: dados.ativa ? '#155724' : '#721c24',
						padding: '4px 12px',
						borderRadius: '20px',
						fontSize: '13px',
						fontWeight: '500',
					}}>
					{dados.ativa ? '● Ativa' : '● Inativa'}
				</span>
			</div>

			{/* Lista de compras */}
			<p
				style={{
					margin: '0 0 8px',
					fontSize: '13px',
					color: '#888',
					fontWeight: '600',
					textTransform: 'uppercase',
					letterSpacing: '0.05em',
				}}>
				Compras
			</p>
			<ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px' }}>
				{dados.compras.map((compra, i) => (
					<li
						key={i}
						style={{
							display: 'flex',
							justifyContent: 'space-between',
							padding: '8px 0',
							borderBottom: '1px solid #f0f0f0',
							fontSize: '14px',
						}}>
						<span>{compra.nome}</span>
						<span style={{ color: '#555' }}>{compra.preco}</span>
					</li>
				))}
			</ul>

			{/* Total */}
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					fontWeight: '600',
					fontSize: '15px',
					paddingTop: '8px',
				}}>
				<span>Total</span>
				<span>R$ {total.toLocaleString('pt-BR')}</span>
			</div>

			{/* Alerta de gasto alto */}
			{gastoAlto && (
				<div
					style={{
						marginTop: '16px',
						backgroundColor: '#fff3cd',
						border: '1px solid #d4a017',
						borderRadius: '8px',
						padding: '10px 14px',
						fontSize: '13px',
						color: '#7d4e00',
					}}>
					⚠️ Gasto acima de R$ 10.000 — cliente de alto valor!
				</div>
			)}
		</div>
	);
};
const App = () => {
	const { useState } = React;
	const [selecionado, setSelecionado] = useState('luana');
	const dados = selecionado === 'luana' ? luana : mario;

	const btnStyle = (nome) => ({
		padding: '8px 20px',
		marginRight: '8px',
		borderRadius: '8px',
		border: '1px solid',
		cursor: 'pointer',
		fontWeight: '500',
		fontSize: '14px',
		borderColor: selecionado === nome ? '#185FA5' : '#ddd',
		backgroundColor: selecionado === nome ? '#E6F1FB' : '#fff',
		color: selecionado === nome ? '#185FA5' : '#333',
	});

	return (
		<div style={{ padding: '32px', fontFamily: 'sans-serif' }}>
			<div style={{ marginBottom: '20px' }}>
				<button
					style={btnStyle('luana')}
					onClick={() => setSelecionado('luana')}>
					Luana
				</button>
				<button
					style={btnStyle('mario')}
					onClick={() => setSelecionado('mario')}>
					Mario
				</button>
			</div>
			<ClienteCard dados={dados} />
		</div>
	);
};
export default App;
