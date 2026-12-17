class ProductDriver{
    public static void main(String[] args){
        Product p1 = new Product();
        Product p2 = new Product();
        Product p3 = new Product();
        Product p4 = new Product();

        p1.name = "Mascara";
        p1.brand = "Lakme";
        p1.price = 250.00f;

        p2.name = "Moisturizer";
        p2.brand = "JOY";
        p2.price = 1250.00f;

        p3.name = "Hair Oil";
        p3.brand = "Dabur";
        p3.price = 550.00f;

        p4.name = "Shampoo";
        p4.brand = "Head&Shoulders";
        p4.price = 350.004f;

System.out.println("object reference is " + p1 );
System.out.println("price of p2 is " + p2.price ); 


}
}