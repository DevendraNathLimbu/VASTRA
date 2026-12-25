import AnnouncementBar from "../components/layout/AnnouncementBar";
import Header from "../components/layout/Header";
import CollectionTabs from "../components/layout/collections/CollectionTabs";
import CollectionListing from "../components/layout/collections/CollectionListing";
import CollectionToolBar, { type SortOption, } from "../components/layout/collections/CollectionToolBar";
import ScrollToTop from "../components/layout/ScrollToTop";
import Footer from "../components/layout/Footer";
import { useState } from "react";

// const [sortBy, setSortBy] = useState<SortOption>("featured");
// const [filtersOpen, setFiltersOpen] = useState(false);

function Collections() {
    const [activeCollection, setActiveCollection] = useState("All");

    return (
        <>
        <AnnouncementBar/>
        <Header/>
        <CollectionTabs
         activeCollection={activeCollection}
         onCollectionChange={setActiveCollection}
       />

       <CollectionToolBar
        //  sortBy={sortBy}
        //  onSortChange={setSortBy}
        //  onFilterClick={() => setFiltersOpen(true)}
       />

       <CollectionListing />
       <Footer/>
       <ScrollToTop/>
        </>
    )
}

export default Collections;