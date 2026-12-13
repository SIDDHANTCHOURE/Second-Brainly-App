
import Logo from "../ui/Logo"
import { TwitterIcon } from "../ui/Twitter"
import { YoutubeIcon } from "../ui/Youtube"
import DocumentIcon from "../ui/Document"
import LinkIcon from "../ui/Link"
import { HashIcon } from "../ui/Hash"
import { Bookmark } from "lucide-react"
import AllContent from "../ui/AllContent"

type Section1Props = {
  onAllItemsClick: () => void;
  onTwitterClick: () => void;
  onYoutubeClick: () => void;
  onDocumentsClick: () => void;
  onLinksClick: () => void;
  onTagsClick: () => void;
  onBookmarksClick: () => void;
};

const Section1 = ({
  onAllItemsClick,
  onTwitterClick,
  onYoutubeClick,
  onDocumentsClick,
  onLinksClick,
  onTagsClick,
  onBookmarksClick,
}: Section1Props) => {

  const menuItems = [
    { name: "All Items", icon: <AllContent size="lg" />, onClick: onAllItemsClick },
    { name: "Twitter", icon: <TwitterIcon size="lg" />, onClick: onTwitterClick },
    { name: "Youtube", icon: <YoutubeIcon size="lg" />, onClick: onYoutubeClick },
    { name: "Documents", icon: <DocumentIcon />, onClick: onDocumentsClick },
    { name: "Links", icon: <LinkIcon />, onClick: onLinksClick },
    { name: "Tags", icon: <HashIcon size="lg" />, onClick: onTagsClick },
    { name: "Bookmarks", icon: <Bookmark size={24} />, onClick: onBookmarksClick },
  ]

  return (
    <div
      className="h-full w-full bg-white border-r border-slate-100"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >

      <div className="flex flex-col gap-5">

        {/* Logo */}
        <div className="flex m-3 items-center gap-2 pl-2">
          <Logo />
          <span
            className="text-lg font-semibold text-slate-900"
            style={{
              fontFamily: '"Sora", sans-serif',
              fontOpticalSizing: "auto",
              fontWeight: 600,
            }}
          >
            Second Brainly
          </span>
        </div>

        {/* Sidebar Menu */}
        <div className="flex flex-col gap-1 px-3">

          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={item.onClick}
              className="
                group flex items-center gap-3
                w-full h-12 px-4
                rounded-lg
                text-[#1E293B]
                transition-all duration-200 ease-in-out
                hover:bg-purple-50
                hover:text-purple-700
                hover:translate-x-0.5
                cursor-pointer
              "
            >
              <span className="transition-colors duration-200 group-hover:text-purple-700">
                {item.icon}
              </span>

              <span className="font-medium text-sm">
                {item.name}
              </span>
            </button>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Section1
