interface props {

    SearchValue : string;
    SetSearchValue : (SearchValue : string) => void;
}

const Search = ({SearchValue , SetSearchValue} : props)  => {
  return (
    <div className="search">
        <div>

            <img src="/search.png" alt="search png"/>
            <input

                type="text"
                placeholder="Search through thousand of Movies"
                value= {SearchValue}
                onChange={(e) => SetSearchValue(e.target.value)}


            />




        </div>

    </div>
  );
};

export default Search;

