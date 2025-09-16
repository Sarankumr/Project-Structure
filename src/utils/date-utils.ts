import dayjs from "dayjs";



export function formatDate(dateString: string, format = "ddd, DD MMM YYYY") {
    const date = dayjs(dateString);
    if (!date.isValid()) return 'invalid date';
    return date.format(format);
}


export const isMonthKey = (key: string) => {
    return key.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-\d{2}/);
};


export const getMonthsBetweenDates = (
    startDateString: string,
    endDateString: string,
    frequency = "monthly", // Options: 'monthly', 'quarterly', 'half-yearly', 'yearly'
) => {
    const startDate = new Date(startDateString);
    const endDate = new Date(endDateString);

    const result: string[] = [];
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
        const monthYearString = currentDate
            .toLocaleString("en-US", { month: "short", year: "2-digit" })
            .split(" ")
            .map((part, index) => (index === 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part))
            .join(" ");
        result.push(monthYearString);

        // Move to the next month based on frequency
        if (frequency === "quarterly") {
            currentDate.setMonth(currentDate.getMonth() + 3);
        } else if (frequency === "half-yearly") {
            currentDate.setMonth(currentDate.getMonth() + 6);
        } else if (frequency === "yearly") {
            currentDate.setFullYear(currentDate.getFullYear() + 1);
        } else {
            currentDate.setMonth(currentDate.getMonth() + 1); // Default to monthly
        }

        currentDate.setDate(1);
    }

    return result;
};

export const getMonthName = (monthNumber: number) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (monthNumber >= 1 && monthNumber <= 12) {
        const monthName = months[monthNumber - 1];
        return monthName;
    } else {
        return "NA";
    }
};



export const convertDateFormatMMM = (dateTimeString: any) => {
    const parsedDate = dayjs(dateTimeString);
    if (!parsedDate.isValid()) return "";
    const formattedDate = parsedDate.format("DD-MMM-YYYY");
    return formattedDate;
};

export const getCurrentDate = () => {
    const today: Date = new Date();
    const yyyy: number = today.getFullYear();
    let mm: number | string = today.getMonth() + 1; // Months start at 0!
    let dd: number | string = today.getDate();

    if (dd < 10) dd = "0" + dd;
    if (mm < 10) mm = "0" + mm;

    const formattedToday = `${dd}/${mm}/${yyyy}`;
    return formattedToday;
};


export const getCurrentDateProjectSummaryFormat = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dd: any = today.getDate();
    const formattedToday = `${dd}${getDaySuffix(dd)} ${monthNames[today.getMonth()]}, ${yyyy}`;
    return formattedToday;
};



const getDaySuffix = (day: number) => {
    if (day >= 11 && day <= 13) {
        return "th";
    }
    switch (day % 10) {
        case 1:
            return "st";
        case 2:
            return "nd";
        case 3:
            return "rd";
        default:
            return "th";
    }
};

export const getCurrentDateDDMMYYYY = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm: any = today.getMonth() + 1; // Months start at 0!
    let dd: any = today.getDate();

    if (dd < 10) dd = "0" + dd;
    if (mm < 10) mm = "0" + mm;

    const formattedToday = dd + "/" + mm + "/" + yyyy;
    return formattedToday;
};

export const getCurrentTimeHHMM = () => {
    const today = new Date();
    let hh: any = today.getHours();
    let mm: any = today.getMinutes();

    if (hh < 10) hh = "0" + hh;
    if (mm < 10) mm = "0" + mm;

    const formattedTime = hh + ":" + mm;
    return formattedTime;
};



export const convertDateFormat = (dateTimeString: string) => {
    const dateOnly = dateTimeString.split(" ")[0];
    const [year, month, day] = dateOnly.split("-");
    return `${day}-${month}-${year}`;
};