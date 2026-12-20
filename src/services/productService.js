import axios from "axios";

export async function getProducts() {
    const response = await axios.get("https://js-course-app-o5ewu.ondigitalocean.app/products");
    return response.data;
}
