import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MemberIdCard from "../components/MemberIdCard";
import { useParams } from "react-router-dom";
import { log } from "console";

export default function IDCardPage() {
  // Try to get token from URL param or query param
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const tokenParam = token || searchParams.get("token");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tokenParam) {
      setError("कोई टोकन नहीं मिला!");
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`http://localhost:3000/api/membership/idcard/${tokenParam}`)
      .then((res) => res.json())
      
      .then((data) => {
           console.log("API Response:", data); 
        if (data.success && data.data) {
          setUser(data.data);
        } else {
          setError("Invalid ID Card token!");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("डेटा लोड करने में समस्या!");
        setLoading(false);
      });
      
  }, [tokenParam]);
  console.log ("Token from URL:", tokenParam);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#e87722] mb-6"></div>
        <div className="text-lg font-bold text-[#0f2056]">कृपया प्रतीक्षा करें, आपका आईडी कार्ड तैयार किया जा रहा है...</div>
      </div>
    );
  }
  if (error) {
    return <div className="text-center text-red-600 font-bold py-10">{error}</div>;
  }
  return (
    <div className="py-10 flex flex-col items-center">
      <MemberIdCard userData={user} />
    </div>
  );
}
