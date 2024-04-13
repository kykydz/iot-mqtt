export function formatISODate(isoDate: string) {
	// Parse the ISO date string
	const date = new Date(isoDate);

	// Extract hours, minutes, seconds, day, month, and year
	const hours = date.getHours().toString().padStart(2, '0');
	const minutes = date.getMinutes().toString().padStart(2, '0');
	const seconds = date.getSeconds().toString().padStart(2, '0');
	const day = date.getDate().toString().padStart(2, '0');
	const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is zero-based
	const year = date.getFullYear().toString();

	// Format the output string
	const formattedDate = `${hours}:${minutes}:${seconds} ${day}-${month}-${year}`;

	return formattedDate;
}
