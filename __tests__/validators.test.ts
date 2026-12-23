import {validatePhone, validateRequired} from "../src/core/validators";

test('validatePhone accepts Egyptian mobile numbers only', () => {
    expect(validatePhone('01010800921')).toBeNull();
    expect(validatePhone('')).not.toBeNull();
    expect(validatePhone('0101080092')).not.toBeNull();
    expect(validatePhone('01310800921')).not.toBeNull();
});

test('validateRequired rejects blank values', () => {
    expect(validateRequired('  ', 'City')).toBe('City cannot be empty');
    expect(validateRequired('Cairo', 'City')).toBeNull();
});
