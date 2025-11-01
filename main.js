var tl = gsap.timeline({
    scrollTrigger:{
        trigger:"#s1",
        start:"0% 100%",
        end:"50% 50%",
        scrub:true,
        
    }
})

var tl1 = gsap.timeline({
    scrollTrigger:{
        trigger:"#s2",
        start:"0% 110%",
        end:"50% 50%",
        scrub:true,
       
    }
})


tl.to(".hero-center-image",{
    top:"125%",
    width:"15vw",
    left:"53%",
    rotate:"0deg",
}
)

tl1.to(".hero-center-image",{
    top:"207%",
    width:"10vw",
    left:"29.5%",
    
    
}
)

var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:"#s3",
        start:"0% 100%",
        end:"50% 50%",
        scrub:true,
        
    }
})


tl2.to(".hero-center-image",{
    top:"270%",
    width:"15vw",
    left:"29.8%",
    rotate:"-56.7deg",
    
}
)

