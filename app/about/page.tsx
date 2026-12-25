import { AboutPage } from "@/components/about/about-page"
import { PhysicianSchema, BreadcrumbSchema } from "@/components/schema"

export default function Page() {
  return (
    <>
      <PhysicianSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://myprimaryid.com/" },
          { name: "About Dr. Tzur Gabi", url: "https://myprimaryid.com/about/" },
        ]}
      />
      <AboutPage />
    </>
  )
}
