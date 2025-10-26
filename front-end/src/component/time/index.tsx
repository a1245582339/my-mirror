import type React from "react";
import { useEffect, useState } from "react";

const Time: React.FC = () => {
	const [time, setTime] = useState<string>(() => formatTime(new Date()));

	function formatTime(d: Date) {
		const pad = (n: number) => n.toString().padStart(2, "0");
		return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
	}
	
	useEffect(() => {
		const id = setInterval(() => setTime(formatTime(new Date())), 1000);
		return () => clearInterval(id);
	}, []);

	return <div>{time}</div>;
};

export default Time;