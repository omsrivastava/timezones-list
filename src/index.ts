import tzs from "./timezones.json";

interface TimeZone {
  label: string;
  tzCode: string;
  name: string;
  utc: string;
}

export { TimeZone };
export const timezones = tzs as TimeZone[];
export default timezones;
