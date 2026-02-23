import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setProvince,
  setRegency,
  setDistrict,
  resetLocation,
  fetchRegions,
} from "../utils/location";
import {
  IoBusinessOutline,
  IoFunnelOutline,
  IoGlobeOutline,
  IoLocationOutline,
  IoMapOutline,
} from "react-icons/io5";
import ComboBox from "../components/ComboBox";

const SideBar = () => {
  const dispatch = useDispatch();

  const {
    provinceId,
    regencyId,
    districtId,
    provinces,
    regencies,
    districts,
    loading,
  } = useSelector((state) => state.location);

  useEffect(() => {
    dispatch(fetchRegions());
  }, [dispatch]);

  const filteredRegencies = regencies.filter(
    (k) => String(k.province_id) === provinceId
  );

  const filteredDistricts = districts.filter(
    (kc) => String(kc.regency_id) === regencyId
  );

  if (loading) return <aside className="w-64 p-4">Loading...</aside>;

  return (
    <aside className="w-72 h-screen bg-[#fefefe] flex flex-col shadow-lg px-8 border-r-2 border-gray-100">
      <div className="flex items-center align-middle justify-center gap-1">
        <div className="flex p-2 rounded-xl bg-[#d8edff] text-[#4d97e2]">
          <IoGlobeOutline size={20} />
        </div>
        <div className="py-6 font-bold text-lg text-center">
          Frontend Assessment
        </div>
      </div>
      <div className="text-[0.6rem] text-gray-400 font-bold py-6 tracking-[2px]">
        FILTER WILAYAH
      </div>
      <div className="mb-12">
        <ComboBox
          value={provinceId}
          label="PROVINSI"
          name="province"
          onChange={(e) => dispatch(setProvince(e.target.value))}
          options={provinces}
          placeholder="-- Pilih Provinsi --"
          icon={IoMapOutline}
          containerClassName="mb-6"
        />
        <ComboBox
          value={regencyId}
          label="KOTA/KABUPATEN"
          name="regency"
          onChange={(e) => dispatch(setRegency(e.target.value))}
          options={filteredRegencies}
          placeholder="-- Pilih Kota --"
          icon={IoBusinessOutline}
          containerClassName="mb-6"
        />
        <ComboBox
          value={districtId}
          label="KECAMATAN"
          name="district"
          onChange={(e) => dispatch(setDistrict(e.target.value))}
          options={filteredDistricts}
          placeholder="-- Pilih Kecamatan --"
          icon={IoLocationOutline}
          containerClassName="mb-6"
        />
      </div>
      <div className="w-full">
        <button
          className="flex w-full items-center text-center align-middle justify-center border-2 border-gray-400 py-3 rounded-xl bg-white text-xs text-gray-800 font-semibold tracking-widest hover:cursor-pointer hover:border-[#4d97e2]"
          onClick={() => dispatch(resetLocation())}
        >
          <IoFunnelOutline size={18} className="mr-2" />
          RESET
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
