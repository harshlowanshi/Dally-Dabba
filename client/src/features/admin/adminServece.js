import axios from 'axios'

const fatchAllUser= async(token)=>{
    const option = {
        headers:{
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.get("/api/admin/view-users",option)
return response.data
}


const fatchAllOrders= async(token)=>{
    const option = {
        headers:{
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.get("/api/admin/view-orders",option)
return response.data
}

const fatchAllRating= async(token)=>{
    const option = {
        headers:{
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.get("/api/admin/view-rating",option)
return response.data
}

const fatchAllMeals= async(token)=>{
    const option = {
        headers:{
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.get("/api/meal",option)
return response.data
}

const adminServece = {
    fatchAllUser,
    fatchAllOrders,
    fatchAllRating,
    fatchAllMeals
}

export default adminServece