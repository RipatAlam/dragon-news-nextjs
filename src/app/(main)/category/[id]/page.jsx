import LeftSidebar from "@/components/homepage/news/LeftSidebar";
import NewsCard from "@/components/homepage/news/NewsCard";
import RightSidebar from "@/components/homepage/news/RightSidebar";
import { getCategories, getNewsByCategoryId } from "@/lib/data";
import React from "react";

export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const news = await getCategories(id);
  return {
    title: news.title,
    description: news.details,
  };
}


const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;
  console.log("paramsRes", id);

  const categories = await getCategories();
  //console.log("categories", categories.news_category);

  const news = await getNewsByCategoryId(id);
  //console.log("news", news);

  return (
    <div className="container mx-auto grid grid-cols-12 gap-4 my-15">
      <div className="col-span-3">
        <LeftSidebar categories={categories} activeId={id} />
      </div>
      <div className="text-3xl col-span-6">
        <h1 className="font-bold text-lg">News By Category</h1>
        <div className="space-y-4 mt-6">
          {news.length > 0 ? (
            news.map((n) => {
              return (
                <NewsCard key={n._id} news={n}>
                  {n.title}
                </NewsCard>
              );
            })
          ) : (
            <div className="p-6 font-bold text-4xl text-center rounded-md border">
              No news found
            </div>
          )}
        </div>
      </div>
      <div className="font-bold text-3xl col-span-3">
        <RightSidebar />
      </div>
    </div>
  );
};

export default NewsCategoryPage;
