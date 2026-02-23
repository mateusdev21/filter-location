import React from "react";
import { useSelector } from "react-redux";

const Header = () => {
  const { provinceId, regencyId, districtId, provinces, regencies, districts } =
    useSelector((state) => state.location);

  const selectedProvince = provinces.find(
    (p) => String(p.id) === String(provinceId)
  );

  const selectedRegency = regencies.find(
    (r) => String(r.id) === String(regencyId)
  );

  const selectedDistrict = districts.find(
    (d) => String(d.id) === String(districtId)
  );

  const breadcrumbItems = [
    { label: "Indonesia" },
    selectedProvince && { label: selectedProvince.name },
    selectedRegency && { label: selectedRegency.name },
    selectedDistrict && { label: selectedDistrict.name },
  ].filter(Boolean);

  return (
    <header className="w-full p-6 bg-[#fefefe] border-b-2 border-gray-100">
      <nav className="flex items-center gap-2 text-sm tracking-widest">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;

          return (
            <React.Fragment key={index}>
              <span
                className={
                  isLast ? "text-[#4d97e2] font-semibold" : "text-gray-500"
                }
              >
                {item.label}
              </span>

              {!isLast && <span className="text-gray-400"> &gt; </span>}
            </React.Fragment>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;
