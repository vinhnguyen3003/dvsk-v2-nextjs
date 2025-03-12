import React from "react";

type ProfileInfoItemProps = {
  label?: string;
  content?: string;
};

const ProfileInfoItem: React.FC<ProfileInfoItemProps> = ({
  label = "ID game",
  content,
}) => {
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
        {label}:
      </h4>
      <h3 className="profile-text-color text-base font-extrabold md:text-3xl lg:text-[40px]">
        {content}
      </h3>
    </div>
  );
};

export default ProfileInfoItem;
