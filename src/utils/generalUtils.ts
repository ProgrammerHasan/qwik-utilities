export const formatDate = (
    value: string | Date,
    formatting: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }
) => {
    if (!value) return value;
    return new Intl.DateTimeFormat("en-US", formatting).format(new Date(value));
};

export const formatDateToMonthShort = (value: string | Date, toTimeForCurrentDay = true) => {
    const date = new Date(value);
    let formatting: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
    if (toTimeForCurrentDay && date.toDateString() === new Date().toDateString()) {
        formatting = { hour: "numeric", minute: "numeric" };
    }
    return new Intl.DateTimeFormat("en-US", formatting).format(new Date(value));
};

export const getFileExt = (uri: string) => uri.includes('.') ? uri.split('.').pop() : '';

export const getYearOptions = (from = 1950, to = new Date().getFullYear()) => {
    let result = [];
    for (let i = to; i >= from; i--) {
        result.push({ label: i, value: i });
    }
    return result;
};

export const removeFalsy = (obj: any) => {
    let newObj: any = {};
    Object.keys(obj).forEach(props => {
        if (obj[props] || obj[props] === '0' || obj[props] === 0 || obj[props] !== '') {
            newObj[props] = obj[props];
        }
    });
    return newObj;
};

export const getNumberWithOrdinal = (n: number) => {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export const handleGetDirection = (lat = '', lng = '') => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
};

export const convertTimeFormat = (time = '') => {
    if (!time) return '';
    let [hr, min] = time.split(':');
    let hour = parseInt(hr);
    if (hour < 12) return `${hour}:${min} AM`;
    return `${hour - 12 < 10 ? `0${hour-12}` : hour-12}:${min} PM`;
};

export const isJsonParsable = (str: string) => {
    try { JSON.parse(str); } catch { return false; }
    return true;
};

export const duplicateObj = (obj: any) => JSON.parse(JSON.stringify(obj));

export const makeTwoDigit = (num: number) => num < 10 ? `0${num}` : num.toString();

export const doesObjsMatch = (obj1: any, obj2: any) => JSON.stringify(obj1) === JSON.stringify(obj2);

export const onlyAllowNumber = (evt: KeyboardEvent) => {
    const charCode = evt.which ? evt.which : evt.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode !== 46) evt.preventDefault();
};

export const createDateObj = (date: string, time: string) => {
    try {
        const [y, m, d] = date.split('-');
        const [hr, min] = time.split(':');
        return new Date(parseInt(y), parseInt(m)-1, parseInt(d), parseInt(hr), parseInt(min));
    } catch (e) { console.log('Error createDateObj', e); return null; }
};

export const getYoutubeVideoId = (link: string) => {
    try { let url = new URL(link); return url.searchParams.get('v') || ''; } catch { return ''; }
};