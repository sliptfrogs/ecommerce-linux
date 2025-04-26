export const UpdateImageService = (checkNewField = '', newUpdateField, pathFieldName) => {
    const productUpdateDeletedImageArray = newUpdateField
      .split(',')
      .filter((item) => item.trim() !== '');
    let ErrorField = null; // Default initialization
    if (!checkNewField && productUpdateDeletedImageArray.length === 0) {
      ErrorField = {
        type: 'field',
        value: '',
        msg: `Field ${pathFieldName} is required`,
        path: pathFieldName,
        location: 'body',
      };
      checkNewField = null;
    } else if (!checkNewField) {
      checkNewField = productUpdateDeletedImageArray.join(',');
    } else if (productUpdateDeletedImageArray.length > 0) {
      checkNewField += `,${productUpdateDeletedImageArray.join(',')}`;
    }
    return { checkNewField, ErrorField };
  };
  