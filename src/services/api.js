const BASE_URL = "https://dummyjson.com";

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 30, 
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login gagal");
  }

  return data;
}

export async function getProduct() {
  const res = await fetch(`${BASE_URL}/products?limit=100`);

  const data = await res.json();

  const map = {};

  data.products.forEach((prod) => {
    if (!map[prod.category] || prod.rating > map[prod.category].rating) {
      map[prod.category] = prod;
    }
  });
  // console.log(data);
  // console.log(map);
  //   return Object.values(map);
  return Object.values(map).sort((a, b) => b.rating - a.rating);
}

export async function getProductId(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) {
        throw new Error(`Error: ${res.status}`)
    }
    console.log(res)

    return res.json()
}
