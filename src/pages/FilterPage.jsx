import React from "react";
import { useSelector } from "react-redux";

const FilterPage = () => {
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
  
  return (
    <div className="text-center">
      <div className="mb-16">
        <p className="text-xs text-[#3791e7] font-semibold tracking-[1.8px] mb-4">
          PROVINSI
        </p>
        <h1 className="text-6xl font-bold">{selectedProvince?.name || "-"}</h1>
      </div>

      <div className="mb-16">
        <p className="text-xs text-[#3791e7] font-semibold tracking-[1.8px] mb-4">
          KOTA / KABUPATEN
        </p>
        <h2 className="text-5xl font-bold">{selectedRegency?.name || "-"}</h2>
      </div>

      <div className="mb-16">
        <p className="text-xs text-[#3791e7] font-semibold tracking-[1.8px] mb-4">
          KECAMATAN
        </p>
        <h3 className="text-4xl font-bold">{selectedDistrict?.name || "-"}</h3>
      </div>
    </div>
  );
};

export default FilterPage;
