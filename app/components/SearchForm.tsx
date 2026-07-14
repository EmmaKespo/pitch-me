import SearchFormReset from "./SearchFormReset";

const SearchForm = () => {
    const query = 'test'

    
  return (
    <form action="/"  className='search-form'>
        <input 
        type="text" 
        name='Query'
        defaultValue=""
        className='search-input'
        placeholder='Search startups'
        />
        <div className='flex gap-2 '>
            {query && <SearchFormReset />}

            <button type="submit" className="search-btn text-white-100">
                S
            </button>
        
        </div>
    </form>
  );
}

export default SearchForm;