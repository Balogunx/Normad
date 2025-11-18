import { BsBarChartFill, BsFillStarFill } from "react-icons/bs";
import { PiGlobeFill } from "react-icons/pi";

import { IStats } from "@/types";

export const stats: IStats[] = [
    {
        title: "1M+",
        icon: <BsBarChartFill size={34} className="text-blue-500" />,
        description: "Downloads across the Normad apps and growing."
    },
    {
        title: "4.9",
        icon: <BsFillStarFill size={34} className="text-yellow-500" />,
        description: "Average rating across app stores for the Normad family."
    },
    {
        title: "3",
        icon: <PiGlobeFill size={34} className="text-green-600" />,
        description: "Focused apps in the Normad family: QR Box, Normad Scan, and Normad Notes."
    }
];