import { useState, useEffect } from "react";
import UserList from "../UserList/UserList";
import ProductCard from "../ProductCard/ProductCard";

import WithLoading from "../WithLoading/WithLoading";
import WithTheme from "../WithTheme/WithTheme"

const UserListWithLoading = WithLoading(UserList);
const ProductWithLoading = WithLoading(ProductCard);
const ProductWithTheme = WithTheme(ProductCard);

function Content() {
  const [isLoading, setIsLoading] = useState(true);
  const users = ["jorji", "ana", "nika", "mariam"];

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-5">top saiti</h1>
      <div className="mb-8">
        <ProductWithTheme theme="dark" title="bneli" text="ghame" />
        <ProductWithTheme theme="light" title="nateli" text="dghe" />
      </div>

      <div>
        <div className="bg-white p-4 rounded shadow mb-4">
          <UserListWithLoading isLoading={isLoading} users={users} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <ProductWithLoading
            isLoading={isLoading}
            title="chaitvirta"
            text="ra tkma unda"
          />
        </div>
      </div>
    </div>
  );
}

export default Content;
