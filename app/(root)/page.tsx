import SearchForm from "@/app/components/SearchForm"
export default function Home() {
  return (
    <>
    <section className="pink_container">
    <h1 className="heading">pitch your startup, <br /> connect with enterpreneures.</h1>
    <p className="sub-heading max-w-3xl!">
      Submit ideas, vote on piches, and get noticed in virtual competitions.
    </p>
    <SearchForm />
    </section>
    
    </>
  )
}