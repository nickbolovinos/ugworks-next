import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Dropdown from 'react-bootstrap/Dropdown';

const SearchStock = ({onSelect}) => {
	const [data, setData] = useState([]);
	const [inputValue, setInputValue] = useState('');
	const [showDropdown, setShowDropdown] = useState(false);
	const dropdownRef = useRef(null);
	const requestId = useRef(0);

	const onUserEntry = (e) => {
		const symbol = e.target.value;
		const currentRequestId = ++requestId.current;
		setInputValue(symbol);

		if (!symbol.trim()) {
			setData([]);
			setShowDropdown(false);
			return;
		}

		const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
		const apiURL = isLocalhost ? 'http://localhost:3500/api/searchstock' : '/api/searchstock';

		axios
			.post(apiURL, { symbol }, { timeout: 10000 })
			.then((response) => {
				if (currentRequestId !== requestId.current) {
					return;
				}

				const results = Array.isArray(response.data?.data) ? response.data.data : [];
				setData(results);
				setShowDropdown(results.length > 0);
			})
			.catch((error) => {
				if (currentRequestId !== requestId.current) {
					return;
				}

				console.error('Error fetching data:', error);
				setData([]);
				setShowDropdown(false);
			});
	};

	const addStock = (stock) => {
		requestId.current++;
		onSelect(stock);
		setInputValue('');
		setData([]);
		setShowDropdown(false);
	};

	const handleEscape = (e) => {
		if (e.key === 'Escape') {
			setShowDropdown(false);
		}
	};

	useEffect(() => {
		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, []);

	useEffect(() => {
		const handleClickOutside = (e) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
				setShowDropdown(false);
			}
		};

		if (showDropdown) {
			document.addEventListener('click', handleClickOutside);
		}

		return () => document.removeEventListener('click', handleClickOutside);
	}, [showDropdown]);

	return (
		<InputGroup className="col float-end" ref={dropdownRef}>
			<InputGroup.Text id="basic-addon1"><strong>Track a new stock:</strong></InputGroup.Text>
			<Form.Control
				placeholder="Symbol"
				aria-label="Symbol"
				aria-describedby="basic-addon1"
				value={inputValue}
				onChange={onUserEntry}
			/>
			{data && data.length > 0 && (
				<Dropdown show={showDropdown} onToggle={setShowDropdown}>
					<Dropdown.Menu>
						{data.map((row, index) => (
							<Dropdown.Item key={index} onClick={() => addStock(row)}>
								{row.symbol}
								<p>{row.name}</p>
							</Dropdown.Item>
						))}
					</Dropdown.Menu>
				</Dropdown>
			)}
		</InputGroup>
	);
};

export default SearchStock;
