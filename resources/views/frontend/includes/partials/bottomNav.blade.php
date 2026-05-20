<nav class="ux-bottom-nav" aria-label="Mobile navigation">
    <a href="{{ route('home') }}" class="{{ request()->routeIs('home') ? 'active' : '' }}">
        <i class="ph ph-house"></i><span>Home</span>
    </a>
    <a href="{{ route('shop') }}" class="{{ request()->routeIs('shop') ? 'active' : '' }}">
        <i class="ph ph-magnifying-glass"></i><span>Search</span>
    </a>
    <a href="{{ route('wishlist') }}" class="{{ request()->routeIs('wishlist') ? 'active' : '' }}">
        <i class="ph ph-heart"></i><span>Favorites</span>
    </a>
    <a href="{{ route('cart') }}" class="{{ request()->routeIs('cart') ? 'active' : '' }}">
        <i class="ph ph-shopping-cart"></i><span>Cart</span>
    </a>
    <a href="{{ route('account') }}" class="{{ request()->routeIs('account') ? 'active' : '' }}">
        <i class="ph ph-user"></i><span>Profile</span>
    </a>
</nav>
