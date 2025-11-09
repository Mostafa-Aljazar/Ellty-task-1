import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import { useState } from "react";

export default function HomePage() {
  const [allChecked, setAllChecked] = useState(false);
  const [pages, setPages] = useState({
    page1: false,
    page2: false,
    page3: false,
    page4: false,
  });

  const toggleAll = () => {
    const newChecked = !allChecked;
    setAllChecked(newChecked);
    setPages({
      page1: newChecked,
      page2: newChecked,
      page3: newChecked,
      page4: newChecked,
    });
  };

  const updateAllStatus = (newPages: typeof pages) => {
    const allSelected = Object.values(newPages).every((v) => v);
    setAllChecked(allSelected);
  };

  const togglePage = (key: keyof typeof pages) => {
    const updated = { ...pages, [key]: !pages[key] };
    setPages(updated);
    updateAllStatus(updated);
  };

  const customShadowClass =
    "shadow-[0_8px_15px_rgba(20,20,20,0.12),_0_0_4px_rgba(20,20,20,0.1)]";

  return (
    <div className="flex justify-center items-center bg-gray-50 p-8 w-full min-h-screen">
      <div
        className={`flex flex-col justify-center items-center gap-0 mx-auto ${customShadowClass} bg-white p-6 rounded-lg`}
      >
        <Checkbox
          label="All pages"
          variant={allChecked ? "checkedFocused" : "focused"}
          checked={allChecked}
          onChange={toggleAll}
        />

        <div className="my-2.5 border-[#CDCDCD] border-[0.7px] border-solid w-[340px] h-0" />

        <Checkbox
          label="Page 1"
          checked={pages.page1}
          onChange={() => togglePage("page1")}
          variant={"focused"}
        />

        <Checkbox
          label="Page 2"
          checked={pages.page2}
          onChange={() => togglePage("page2")}
          variant={"checked"}
        />

        <Checkbox
          label="Page 3"
          checked={pages.page3}
          onChange={() => togglePage("page3")}
          variant={"checkedHover"}
        />

        <Checkbox
          label="Page 4"
          checked={pages.page4}
          onChange={() => togglePage("page4")}
          variant={"outlined"}
        />

        <Button children="Done" className="mt-4" />
      </div>
    </div>
  );
}
