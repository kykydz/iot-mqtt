import React from 'react';

interface LampProps {
	lampStatus: boolean;
}

const Lamp: React.FC<LampProps> = ({ lampStatus }) => (
	<div>
		<h2>Lamp Status:</h2>
		<p>{lampStatus ? 'ON' : 'OFF'}</p>
	</div>
);

export default Lamp;
