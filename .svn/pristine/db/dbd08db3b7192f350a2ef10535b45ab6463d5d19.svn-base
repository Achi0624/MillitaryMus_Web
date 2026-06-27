import moment from 'moment';
import * as bootstrap from 'bootstrap';
import config from '@/assets/js/config';

export function isBlank(value) {
    if ('boolean' === typeof value) {
        return false;
    }

    return ('' === ('' + (value || '')).trim());
}

export function momentFormat(value, format) {
    if (typeof (value) == 'undefined' || value == null || value == '') return null;
    let str = moment(value).format(format);
    return (('Invalid date' === str) ? '' : str);
}

export function momentFormatMinguo(value, format, defVal) {
    if (typeof (defVal) == 'undefined') defVal = '';
    if (isBlank(value)) return defVal;

    let s = momentFormat(value, format);
    if (s.length == 0) return defVal;

    let yyyy = 'YYYY';
    let idx = format.indexOf(yyyy);
    if (idx == -1 || s.length <= idx) return s;

    let y = parseInt(s.substring(idx, idx + yyyy.length));
    if (isNaN(y)) return s;

    let s0 = s.substring(0, idx);
    let s1 = s.substring(idx + yyyy.length);
    return s0 + (y - 1911) + s1;
}

export function deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
}

export function getModal(id) {
    const element = document.getElementById(id);
    let result = bootstrap.Modal.getInstance(element);
    if (result == null) {
        result = new bootstrap.Modal(element);
    }
    return result;
}

export function getDevicePlatform() {
    const ua = navigator.userAgent;
    if (ua.indexOf(config.androidUserAgent) > -1) { return 'android'; }

    if (ua.indexOf(config.iOSUserAgent) > -1 === ua) { return 'ios'; }

    return 'notmobile';
}