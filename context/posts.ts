import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import { posts } from '../data/posts'
import {categoryListInfo} from '../data/category'


// type CategoryListInfo = {
//     title : string,
//     label : string,
//     checked : boolean
// }

// type Post = {
//     category : string
//     title : string
//     image : string
//     id : string,
//     description : string
//     carouselImg : string
//     type : string
//     checked : boolean
// }

// type PostState = {
//     selectedCategoryList : string[]
//     selectedTypeList : string[]
//     filteredPosts : Post[]
//     allPost : Post[]
//     categoryListInfoState : CategoryListInfo[]
//     isPageWithDescription : boolean
//     clickedPost : any
//     // hideFilterInputs : boolean
//     // setHideFilterInputs : (boolean : any) => void
//     setCategoryListInfoState : (categoryListIsChecked : boolean, index : number) => void
//     setAllPost : (AllPosts : Post[]) => void
//     setFilteredPosts : ( postList : Post[]) => void
//     setSelectedCategoryList: (postList : string) => void
//     setSelectedTypeList : (filteredPost : string) => void
//     setPageWithDescription : (boolean : boolean) => void
//     setClickedPost : (post : any) => void

// }

export const usePosts = create()(

    persist(
        (set)=>({

            allPost : posts,
            setAllPost : (allPost) => set(state => ({allPost})),

            // Category list deer categoryItem iig checklsnii daraa refresh hiihed buh checkuud ustaad bsn bolohoor ted nariin state iig hadgalahaar bolov
            // list info n bolohooroo category dotorh hed baigaag zaana
            categoryListInfoState : categoryListInfo,
            setCategoryListInfoState : (categoryListIsChecked, i ) => set(state => {
                const updatedCatInfo = state.categoryListInfoState.map((singleCategoryInfo, k) => k === i ? {...singleCategoryInfo, checked : !categoryListIsChecked} : singleCategoryInfo)
                return {categoryListInfoState : updatedCatInfo,  count : state.count+ 1}
            }),

            // Type (deerhte adilhan)
            // categoryListInfoState : 

            // selectedCategoryList array ruu checkbox deer darah uyd tuhain utgiig oruulna. ingej ugsnuur the list deh utguudiig filterdej haruulna gesen ug
            selectedCategoryList : [],
            setSelectedCategoryList : ( label ) => set(state => {
        
                    const isExistingLabel = state.selectedCategoryList.includes(label);
                    if(isExistingLabel) {
                        const updatedSelectedCategoryList = state.selectedCategoryList.filter( categoryLabel => categoryLabel != label);
                        return {selectedCategoryList : updatedSelectedCategoryList,  count : state.count+ 1}
                    } else {
                        return {selectedCategoryList : [...state.selectedCategoryList, label],  count : state.count+ 1}
                    }
                
            }),

            // deerh category to adilhan uureg guitsetgene
            selectedTypeList : [],
            setSelectedTypeList : ( label ) => set(state => {
                
                const isExistingLabel = state.selectedTypeList.includes(label);
                if(isExistingLabel) {
                    const updatedSelectedTypeList = state.selectedCategoryList.filter( typeLabel => typeLabel != label);
                    return {selectedTypeList : updatedSelectedTypeList,  count : state.count+ 1}
                } else {
                    return {selectedTypeList : [...state.selectedTypeList, label],  count : state.count+ 1}
                }
            }),

            // Deerh 4n List array dahi bga element eer Niit postuuudiig filterdeh
            filteredPosts : posts,
            setFilteredPosts : ( allPostsList ) => set(state => {
                if (!state.selectedCategoryList.length && !state.selectedTypeList.length ) {
                    return {filteredPosts : allPostsList,  count : state.count+ 1}
                } else {
                    let dirtyPosts = allPostsList.filter( post => {
                        let checker1 = post.category.map(singleCategory => {
                            let isExist = state.selectedCategoryList.includes(singleCategory)
                            if(isExist) return 'ok'
                            else return ''
                        })
                        
                            if(checker1.includes('ok')){
                                return true
                            } 
                            return false
                        
                    });
                
                    if(state.selectedTypeList.length){ dirtyPosts = dirtyPosts.filter( post => {
                        let checker2 = post.category.map(singleCategory => {
                            let isExist = state.selectedTypeList.includes(singleCategory)
                            if(isExist) return 'ok'
                            else return 
                        })
                        if(checker2.includes('ok')){
                            return 'ok'
                        } 
                        return 
                        
                        
                    })}
                    const renderPosts = dirtyPosts.filter((post, idx) => {
                        if(idx >= state.from && state.from + state.postsOfEachPage > idx ){
                            console.log('aa')
                            return true
                        } 
                        return false
                    } )
                    return {filteredPosts : dirtyPosts,  count : state.count+ 1}
                }
            }),

            // Post uudiig haruulah 2page baigaa buguud 1n description pageteigee tsug garch ireh ym hervee tsug garch irdeg bol true
            isPageWithDescription : true,
            setPageWithDescription : (boolean) => set(state => ({isPageWithDescription : !state.isPageWithDescription})),

            // Post clicked hiigdsenuu ?
            clickedPost : posts[0],
            setClickedPost : (post) => set(state=>({clickedPost : post})),

            // Pagination ---------------------------------------------------->>>>
            
            paginatedAndFilteredPosts : posts,
            setPaginatedAndFilteredPosts : (filteredPost) => set(state=>{
                // const renderPosts = filteredPost.filter((post, idx) => {
                //     if(idx >= state.from && state.from + state.postsOfEachPage >= idx ){
                //         return true
                //     } 
                //     return false
                // } )
                // return {paginatedAndFilteredPosts : renderPosts}
            }),
            // actions that client press pagination btns
            postsOfEachPage : posts.length,
            totalPage : 1,
            whatPage : 1,
            from : 0,
            setPage : (whatPage) => set(state=>{
                // changes whatPage, from
                const from = ( whatPage - 1 ) * state.postsOfEachPage
                // state.setFilteredPosts(posts )
                return {from, whatPage,  count : state.count+ 1}
            }),
            nextPage : () => set(state => {
                if(state.whatPage == state.totalPage) {
                    // const from = {state.whatPage - 3} * state.postsOfEachPage;
                    const from = 0;
                    return {whatPage : 1, from,  count : state.count+ 1}
                } else {
                    const from = ( state.whatPage ) * state.postsOfEachPage
                    return {whatPage : state.whatPage + 1, from,  count : state.count+ 1}
                }
            }),
            prevPage : () => set(state => {

                if(state.whatPage === 1) {
                    const from = ( state.totalPage - 1 ) * state.postsOfEachPage;
                    return {whatPage : state.totalPage, from,  count : state.count + 1  }
                } else {
                    const from = ( state.whatPage - 2 ) * state.postsOfEachPage;
                    return {whatPage : state.whatPage - 1, from,  count : state.count+ 1}
                }
                
            }),

            // set up Pagination
            paginateBy : posts.length,
            setPaginateBy : (value) => set(state => {
                //the function changes  totalPage, postsOfEachPage
                const totalPage = Math.ceil(state.filteredPosts.length / value);
                let postsOfEachPage;
                if(posts.length > value) {
                    postsOfEachPage = value;
                } else {
                    postsOfEachPage = posts.length;
                }
                      
                return {totalPage, postsOfEachPage, filteredPosts : state.filteredPosts, count : state.count + 1 }
            }),
            count : 0,
            
            // -------------------------------------------------------------------->>>>>

            // Hide searchInput??
            // hideFilterInputs : true,
            // setHideFilterInputs : (boolean) => set(state=>({hideFilterInputs : !state.hideFilterInputs}))
        }),

        {name : 'filtered-posts'}
    )
)