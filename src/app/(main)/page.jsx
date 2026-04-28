import { redirect } from "next/navigation";


{/*import LeftSidebar from "@/components/homepage/news/LeftSidebar";
import RightSidebar from "@/components/homepage/news/RightSidebar";
import { redirect } from "next/dist/server/api-utils";
import Image from "next/image";

//LeftSidebar Data Fetch
async function getCategories() {
  const res = await fetch("https://openapi.programming-hero.com/api/news/categories");
  const data = await res.json();
  return data.data;
}


async function getNewsByCategoryId(category_id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
  const data = await res.json();
  return data.data;
}*/}

const default_category_id = `01`;
export default async function Home() {
  return redirect(`/category/${default_category_id}`);

  {/*const categories = await getCategories();
  console.log("categories", categories.news_category);

  const news = await getNewsByCategoryId("01");
  console.log("news", news);

  *return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-[60px]">
      <div className="col-span-3">
        <LeftSidebar categories={categories} activeId={""} />
      </div>
      <div className="font-bold text-3xl col-span-6">
        <h1>All Neews</h1>
        <div className="space-y-4">
          {news.map((n) => {
            return <div key={n._id} className="p-6 rounded-md border">{n.title}</div>;
          })}
        </div>
      </div>
      <div className="font-bold text-3xl col-span-3">
        <RightSidebar />
      </div>
    </div>
  )*/}
}
