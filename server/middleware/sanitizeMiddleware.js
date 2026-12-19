function sanitizeObjectInPlace(target) {
  if (!target || typeof target !== 'object' || Buffer.isBuffer(target)) return;

  if (Array.isArray(target)) {
    for (let i = 0; i < target.length; i += 1) {
      sanitizeObjectInPlace(target[i]);
    }
    return;
  }

  for (const key of Object.keys(target)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete target[key];
      continue;
    }
    sanitizeObjectInPlace(target[key]);
  }
}

/**
 * Prevents MongoDB operator injection ($gt, $where, dotted paths) across body, query, and params.
 */
export function sanitizeInputs(req, _res, next) {
  sanitizeObjectInPlace(req.body);
  sanitizeObjectInPlace(req.query);
  sanitizeObjectInPlace(req.params);
  next();
}
