import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import localized from "dayjs/plugin/localizedFormat";
import advanced from "dayjs/plugin/advancedFormat";
import timezone from "dayjs/plugin/timezone";
import duration from "dayjs/plugin/duration";
import advancedFormat from "dayjs/plugin/advancedFormat";

dayjs.extend(utc);
dayjs.extend(localized);
dayjs.extend(advanced);
dayjs.extend(timezone);
dayjs.extend(duration);
dayjs.extend(advancedFormat);

export default dayjs;
