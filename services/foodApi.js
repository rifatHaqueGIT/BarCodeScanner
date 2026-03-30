const BASE_URL = 'https://world.openfoodfacts.org/api/v2/product';

/**
 * Look up a food product by its barcode using the Open Food Facts API.
 * @param {string} barcode - The barcode string (EAN-13, UPC-A, etc.)
 * @returns {Promise<{name: string, brand: string, imageUrl: string|null, barcode: string}>}
 */
export async function lookupBarcode(barcode) {
  const fields = 'product_name,brands,image_front_small_url,nutriscore_grade,nova_group';
  const url = `${BASE_URL}/${barcode}.json?fields=${fields}`;

  let response;
  try {
    response = await fetch(url, {
      headers: {
        'User-Agent': 'BarcodeScannerApp/1.0 - React Native',
      },
    });
  } catch (error) {
    throw new Error('Network error — check your internet connection and try again.');
  }

  if (!response.ok) {
    throw new Error(`Server error (${response.status}). Please try again.`);
  }

  const data = await response.json();

  if (data.status === 0 || !data.product) {
    throw new Error('Product not found in database. Try scanning another barcode.');
  }

  const product = data.product;
  const name = product.product_name || 'Unknown Product';
  const brand = product.brands || '';
  const imageUrl = product.image_front_small_url || null;
  const nutriScore = product.nutriscore_grade || null;
  const novaGroup = product.nova_group || null;

  return {
    barcode,
    name,
    brand,
    imageUrl,
    nutriScore,
    novaGroup,
    displayName: brand ? `${name} — ${brand}` : name,
  };
}
