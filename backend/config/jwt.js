const secret = process.env.JWT_SECRET;
if (!secret && process.env.NODE_ENV !== 'test') {
    throw new Error('JWT_SECRET must be configured.');
}
module.exports = secret || 'super_secret_key';
